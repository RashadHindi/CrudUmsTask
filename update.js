async function updateUser() {
    document.querySelector(".loader-container").classList.add('d-none');

    const params = new URLSearchParams(window.location.search);
    const userId = params.get("id");
    const userName = params.get("name");
    const userEmail = params.get("email");
    const userAge = params.get("age");

    document.getElementById("name").value = userName; 
    document.getElementById("email").value = userEmail; 
    document.getElementById("age").value = userAge; 

    document.querySelector(".edit-form").onsubmit = async function(e) {
        e.preventDefault();

        const user = {
            name: e.target.name.value,
            email: e.target.email.value,
            age: e.target.age.value,
        };

        console.log(user);

        try {
            const response = await axios.patch(`http://ums12.runasp.net/api/users/${userId}`, user);
            window.location.href = "./index.html";
        } catch (err) {
            Swal.fire("You Didn't Update Anything!");
        }
    };
}

updateUser();
