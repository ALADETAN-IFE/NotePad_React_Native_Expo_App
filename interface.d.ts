interface Note {
    id: string;
    title: string;
    content: string;
    createdAt: string;
    updatedAt: string;
    color: string;
    pinned?: boolean;
}

declare module "*.css";