function getData() {

    fetch('https://jsonplaceholder.typicode.com/users/1')

    .then(response => response.json())

    .then(data => {

        document.getElementById("result").innerHTML =
        "<h3>Name: " + data.name + "</h3>" +
        "<p>Email: " + data.email + "</p>";

    })

    .catch(error => {
        console.log(error);
    });

}