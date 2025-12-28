import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if(!MONGODB_URI) {
    throw new Error("Please define the MONGODB_URI environment variable inside .env");
}

let catched = global.mongoose;

if(!catched) {
    catched = global.mongoose = { conn: null, promise: null };
}

export async function coneectionToDB() {
    if(catched.conn) return catched.conn;

    if(!catched.promise) {
        catched.promise = mongoose.connect(MONGODB_URI).then((mongoose) => mongoose);
    }

    catched.conn = await catched.promise;
    return catched.conn;
}