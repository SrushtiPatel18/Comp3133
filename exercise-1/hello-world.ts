let greeter = (firstName: string, lastName: string): string => {
    return `Hello, ${firstName} ${lastName}`;
};

let firstName: string = "Jane";
let lastName: string = "User";

console.log(greeter(firstName, lastName));