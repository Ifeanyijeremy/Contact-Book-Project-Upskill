// Step 1: Created an empty array for the contact book
let contactBook = [];

// Step 2:This is a Function that adds a new contact to the contact book

function addContact(name, phone, email) {
    const contact = {
        name: name,
        phone: phone,
        email: email
    };

    contactBook.push(contact);
    console.log(`${name} has been added.`);
}

// Step 3: This is a Function that searches for a contact by name

function searchContact(name) {
    const contact = contactBook.find(contact =>
        contact.name.toLowerCase() === name.toLowerCase()
    );

    if (contact) {
        console.log("Contact Found:");
        console.log(contact);
    } else {
        console.log("Contact not found please try again with a different name.");
    }
}

// Step 4: This is a Function to list all the contacts alphabetically

function listContacts() {
    const sortedContacts = [...contactBook].sort((a, b) =>
        a.name.localeCompare(b.name)
    );

    console.log("\nAll Contacts in Alphabetical Order:");

    sortedContacts.forEach(contact => {
        console.log(
            `Name: ${contact.name}, Phone: ${contact.phone}, Email: ${contact.email}`
        );
    });
}

// Step 5:This is a Function to add at least 5 contacts
addContact("John Doe", "08012345678", "john@gmail.com");
addContact("jerry ifeanyi", "08123456789", "jerry@gmail.com");
addContact("okeke Johnson", "07098765432", "okeke@gmail.com");
addContact("Amaka Maryan", "09087654321", "amaka@gmail.com");
addContact("Emma Wilson", "08055556666", "emma@gmail.com");

// Step 6: this is a Function to list all contacts
listContacts();

// Step 7:This is a Function to search for a contact
searchContact("jerry ifeanyi");
searchContact("Amaka Maryan");