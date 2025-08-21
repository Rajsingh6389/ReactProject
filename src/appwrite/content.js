import { Client, Databases, Storage, Query, ID } from "appwrite";
import envvar from "../environmentvar/envvar";
import { Permission, Role } from "appwrite";

export class myContent {
    client = new Client();
    databases;
    bucket;

    constructor() {
        this.client
            .setEndpoint(envvar.appwriteurl)
            .setProject(envvar.projectid);
        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }

    async CreatePost({ title, slug, content, featuredimage, status, userId }) {
        try {
            return await this.databases.createDocument(
                envvar.databaseid,
                envvar.collectionid,
                slug,
                { title, content, featuredimage, status, userId },
                [
                    Permission.read(Role.any()),          
                    Permission.update(Role.user(userId)),
                    
                    Permission.delete(Role.user(userId)), // creator can delete
                  ]
            );
        } catch (error) {
            console.log("AppWrite Service : Create Post", error);
        }
    }

    async UpdatePost(documentId, data) {
        try {
            const { slug, ...validData } = data; 
            return await this.databases.updateDocument(
              envvar.databaseid,
              envvar.collectionid,
              documentId, // must be $id
              validData
            );
        } catch (error) {
          console.log("AppWrite Service : Update Post", error);
        }
      }
      

    async DeleteDocument(slug) {
        try {
            await this.databases.deleteDocument(envvar.databaseid, envvar.collectionid, slug);
            return true;
        } catch (error) {
            console.log("AppWrite Service : Delete Post", error);
            return false;
        }
    }

    async GetPost(slug) {
        try {
            return await this.databases.getDocument(envvar.databaseid, envvar.collectionid, slug);
        } catch (error) {
            console.log("AppWrite Service : Get Post", error);
            return null;
        }
    }

    async GetPosts(queries = [Query.equal("status", "published")]) {
        try {
            const res = await this.databases.listDocuments(
                envvar.databaseid,
                envvar.collectionid,
                queries
            );
            return res.documents.map((doc) => ({
                ...doc,
                likes: doc.likes || [],
                comments: doc.comments || [],
            }));
        } catch (error) {
            console.log("AppWrite Service : Get Posts", error);
            return [];
        }
    }
    

    async UploadFile(file) {
        try {
            return await this.bucket.createFile(envvar.bucketid, ID.unique(), file);
        } catch (error) {
            console.log("AppWrite Service : Upload File : ", error);
        }
    }

    async DeleteFile(FileId) {
        try {
            await this.bucket.deleteFile(envvar.bucketid, FileId);
            return true;
        } catch (error) {
            console.log("AppWrite Service : Delete File : ", error);
            return false;
        }
    }

    async getFilePreview(fileid) {
        return this.bucket.getFilePreview(envvar.bucketid, fileid);
    }
}

const content = new myContent();
export default content;
