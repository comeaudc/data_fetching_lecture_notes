# AJAX & Data Fetching

## HTTP Request Types
-   `POST` - Creating data
-   `GET` - Reading data
-   `PUT || PATCH` - PUT updating all of the data, PATCH updating part data
-   `DELETE` - Deleting data

-   C.R.U.D. - common programming acronym

## Status Codes:
-   3 digit codes that represent how a request was handled
-   `200` - success
-   `404` - not found
-   `500` - sever error
-   `400` - bad request
-   `403` - forbidden

## Anatomy of a Request Object:
-   `header` - meta data about the information/request. Data type (JS), security credentials (API keys), request type (GET, POST, PUT, DELETE), session details (user info/signin creds)
-   `body` - any information/data you want to send (OR RECEIVE) with your request


`request: {
    header: {},
    body: {}
}`

## Anatomy of a Response Object:
-   `header` - meta data about the information/request. Data type (JS), security credentials (API keys), request type (GET, POST, PUT, DELETE), session details (user info/signin creds)
-   `body` - any information/data you want to send (OR RECEIVE) with your request


## Most common axios setups:
-   `axios(url, {optionsObj})` - get request unless specified
-   `axios.get(url, {});`
-   `axios.post(url, data, {});` - creating data
-   `axios.put(url, data, {});` `axios.patch(url, data, {});` - updating/editing
-   `axios.delete(url, {});`

- JSON - JavaScript Object Notation