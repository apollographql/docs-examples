import db from "./db/conn.js";
import { ObjectId } from "mongodb";

interface RecordArgs {
  id?: string;
  name?: string;
  position?: string;
  level?: string;
}

const resolvers = {
  Record: {
    id: (parent: { id?: ObjectId; _id?: ObjectId }) => parent.id ?? parent._id,
  },
  Query: {
    async record(_: unknown, { id }: { id: string }) {
      let collection = await db.collection("records");
      let query = { _id: new ObjectId(id) };

      return await collection.findOne(query);
    },
    async records() {
      let collection = await db.collection("records");
      const records = await collection.find({}).toArray();
      return records;
    },
  },
  Mutation: {
    async createRecord(_: unknown, { name, position, level }: RecordArgs) {
      let collection = await db.collection("records");
      const insert = await collection.insertOne({ name, position, level });
      if (insert.acknowledged)
        return { name, position, level, id: insert.insertedId };
      return null;
    },
    async updateRecord(_: unknown, args: RecordArgs) {
      const id = new ObjectId(args.id);
      let query = { _id: new ObjectId(id) };
      let collection = await db.collection("records");
      const update = await collection.updateOne(
        query,
        { $set: { ...args } }
      );
      
      if (update.acknowledged) 
        return await collection.findOne(query);
      
      return null;
    },
    async deleteRecord(_: unknown, { id }: { id: string }) {
      let collection = await db.collection("records");
      const dbDelete = await collection.deleteOne({ _id: new ObjectId(id) });
      return dbDelete.acknowledged && dbDelete.deletedCount == 1 ? true : false;
    },
  },
};

export default resolvers;
