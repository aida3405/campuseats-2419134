import { collection, doc, onSnapshot, query, where, serverTimestamp, writeBatch, updateDoc, deleteDoc } from 'firebase/firestore'
import { db } from '../firebase.js'

export const STATUSES = ['Received', 'Preparing', 'Ready', 'Collected']

//one order per vendor in the cart, all in single batch
export function placeOrders(user, cart, details) {
    const byVendor = new Map()
    for (const line of cart) {
        const lines = byVendor.get(line.item.vendorId) ?? []
        byVendor.set(line.item.vendorId, [...lines, line])
    }
    const batch = writeBatch(db)
    for(const[vendorId, lines] of byVendor) {
        const ref = doc(collection(db, 'orders')) //new document, auto id
        batch.set(ref, {
            studentUid: user.uid,
            studentName: details.name,
            mahallah: details.mahallah,
            pickupTime: details.pickupTime,
            vendorId,
            vendorName: lines[0].item.vendorName,
            items: lines.map(({ item, qty }) => ({ itemId: item.id, name: item.name, price:item.price, qty})),
            total: lines.reduce((sum, { item, qty }) => sum + item.price*qty, 0),
            status: 'Received',
            createdAt: serverTimestamp(),
            vendorOwnerUid: lines[0].item.vendorOwnerUid ?? null,
        })
    }
    return batch.commit()
}

export function subscribeToMyOrders(uid, onData, onError) {
    //TODO3: const q = query(collection(db, 'orders'), where(...)) only this student's orders
    //hint: the field is 'studentUid' and must equal uid
    const q = query(collection(db, 'orders'), where('studentUid', '==', uid))

    return onSnapshot(
        q,
        (snapshot) => {
            const orders = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
            //newest first: sorted here bcs where() + orderBy() on another field needs an index
            orders.sort((a,b) => (b.createdAt?.toMillis?.() ?? Date.now()) -
            (a.createdAt?.toMillis?.() ?? Date.now()))
            onData(orders)
        },
        onError,
    )
}

export function subscribeToVendorOrders(ownerUid, onData, onError) {
    const q = query(collection(db, 'orders'), where('vendorOwnerUid', '==', ownerUid))
    return onSnapshot(q, (s) => onData(s.docs.map((d) => ({ id: d.id, ...d.data() }))), onError)
}

export const updateOrderStatus = (orderId, status) => updateDoc(doc(db, 'orders', orderId), { status }) 

//change one field, other field of order stay as they are
export function changePickupTime(orderId, pickupTime) {
    return updateDoc(doc(db, 'orders', orderId), { pickupTime})
}

//delete: remove whole doc
export function cancelOrder(orderId) {
    return deleteDoc(doc(db, 'orders', orderId)) //as changePickupTime
}

function subscribeWhere(field, value, onData, onError) {
    const q = query(collection(db, 'orders'), where(field, '==', value))
    return onSnapshot(
        q,
        { includeMetadataChanges: true },
        (s) =>
            onData(
                newestFirst(
                    s.docs.map((d) => ({
                        id: d.id,
                        ...d.data(),
                        pending: d.metadata.hasPendingWrites,
                    })),
                ),
                s.metadata.fromCache,
            ),
            onError,
    )
}