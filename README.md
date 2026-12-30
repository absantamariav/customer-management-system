# Customer Management System - JSON Server

A CRM application built with **Vanilla JavaScript**, **JSON Server**, and **Tailwind CSS**. This project focuses on practicing modern JavaScript concepts, modular architecture, client-side data persistence with JSON Server and **REST API**. It allows users to manage customer information through a simple interface. 

The application uses JSON Server to simulate a REST API and handle data persistence, allowing the frontend to communicate with a backend through HTTP requests using the Fetch API.

## Live Demo

[View the project](https://absantamariav.github.io/customer-management-system/)

## Features

* **Customer Listing**: Retrieve and display registered customers, including their name, email, phone number, and company.
* **Add Customers**: Register new customers through a form with required-field validation.
* **Edit Customer Information**: Retrieve existing customer data and update individual records.
* **Delete Customers**: Remove customer records with a confirmation prompt.
* **Responsive Design**: Adapt the customer table into a card-like layout on smaller screens.
* **Dynamic Notifications**: Display success and error messages based on user interactions.

## Technologies

* HTML5
* CSS3
* JavaScript (ES6+)
* JSON Server
* Tailwind CSS.
* ES Modules.

## 📸 Screenshots

### Main Interface
![Main Interface](./assets/screenshots/main-interface.jpg)

### Register Client
![Register Client](./assets/screenshots/register-client.jpg)

### Alert Error
![Alert Error](./assets/screenshots/alert-error.jpg)

### Responsive Design
![Responsive Design](./assets/screenshots/responsive-design.jpg)

## Concepts Practiced

* **Fetch API**: Communicate with a simulated REST API through HTTP requests.
* **CRUD Operations**: Implement Create, Read, Update, and Delete functionality using POST, GET, PATCH, and DELETE methods.
* **Async/Await**: Handle asynchronous operations when retrieving and managing customer records.
* **Error Handling**: Use try...catch to handle potential errors during asynchronous operations.
* **ES6 Modules**: Organize application logic into separate modules.
* **Object-Oriented Programming**: Use classes to separate customer management operations from DOM manipulation.
* **DOM Manipulation**: Dynamically render customer records and update the interface.
* **Event Delegation**: Handle dynamically generated elements through event listeners on parent elements.
* **URLSearchParams**: Retrieve customer IDs from URL query parameters when editing records.

## Run Locally

1. Clone the repository:
```bash
git clone https://github.com/absantamariav/customer-management-system.git
```

2. Navigate to the project directory:
```bash
cd crm-rest-api
```

3. Install JSON Server:
```bash
npm install json-server --save-dev
```

4. Start the JSON Server on port 4000:
```bash
npx json-server db.json -p 4000
```

Open the project folder and run `index.html` using a local development server such as **Live Server** in Visual Studio Code.

## Author

**Anderson Santamaria**

* GitHub: [@absantamariav](https://github.com/absantamariav)
