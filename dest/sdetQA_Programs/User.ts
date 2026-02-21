class User  {
    name: string;
    private email: string;

    private readonly city: string = "New York";
    constructor(name: string, email: string) {
        this.name = name;
        this.email = email;
        this.city = "Manhattan";
    }
}
console.log("User class defined.");
const user1 = new User("Alice", "alice@example.com");
console.log("Type of user1:", typeof user1);
console.log(user1);
user1.name = "Bob"; //
console.log(user1);

export default User;