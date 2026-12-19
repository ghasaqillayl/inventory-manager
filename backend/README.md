This folder creates a backend server, connected to an sqlite database, and serves the backend apis used by the frontend.

## Required endpoints

### Products
- Search products by name
- Get product details by id
- Get all products
- Create a new product
- Update product details by id
- Delete product by id

### Stock
- Get stock levels for a product by id
- Get products filtered by stock levels
- Set a minimum stock level for a product by id

### Orders
- Create a new order
- Add items to an order
- Remove items from an order
- Fulfill an order (recieve money and update stock levels)
- Get history of orders

### Reordering
- Create a new reorder request
- Update status of the reorder request (Pay money, receive stock)

### Analytics
- Get sales report for a given time period
- Get inventory report of current inventory levels