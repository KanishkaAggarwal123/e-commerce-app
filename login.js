async function loginUser() {

    const email =
    document.getElementById("email").value;

    const password =
    document.getElementById("password").value;

    try {

        const response = await fetch(
            "http://localhost:5000/login",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email,
                    password
                })
            }
        );

        const data =
        await response.json();

        alert(data.message);

        if(data.message === "Login Successful"){
            localStorage.setItem(
    "loggedInUser",
    email
);

            window.location.href =
            "index.html";

        }

    }

    catch(error){

        alert("Server Error");

        console.log(error);

    }

}