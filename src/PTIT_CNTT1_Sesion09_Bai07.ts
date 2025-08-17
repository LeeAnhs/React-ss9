type User = {
    id: number;
    name: string;
    email: string;
    age?: number;
};

type UserUpdates = {
    name?: string;
    email?: string;
    age?: number;
    id?: number;
};

function updateUser(
    user: User,
    updates: UserUpdates
): User | string {
    if ("id" in updates) {
        return "Id cannot be changed";
    }
    let updatedUser: User = {
        id: user.id,
        name: updates.name !== undefined ? updates.name : user.name,
        email: updates.email !== undefined ? updates.email : user.email,
    };
    if ("age" in user || "age" in updates) {
        updatedUser.age = updates.age !== undefined ? updates.age : user.age;
    }
    return updatedUser;
}

const user1: User = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
};
const updates1: UserUpdates = {
    name: "Alice Johnson",
};
console.log(updateUser(user1, updates1));

const user2: User = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
};
const updates2: UserUpdates = {
    id: 2,
    name: "Alice Johnson",
};
console.log(updateUser(user2, updates2));