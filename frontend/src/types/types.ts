export type Category = {
    id: number;
    name: string;
}

export type Photo = {
    id: number;
    title: string;
    description: string;
    img: string;
    visible: boolean;
    hiddenByAdmin: boolean;
    user?: { id: number; name: string }
    categories: Category[];
}

export type User = {
    id: number;
    email: string;
    name: string;
    role: "ADMIN" | "USER";
}