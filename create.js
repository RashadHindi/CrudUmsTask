const addUserForm =  document.querySelector(".create-form");
    document.querySelector(".loader-container").classList.add('d-none');

addUserForm.onsubmit = async function(e) {
    e.preventDefault();


    const user ={
        name:e.target.name.value,
        email:e.target.email.value,
        age:e.target.age.value,
    }

    console.log(user);
    const response = await axios.post("http://ums12.runasp.net/api/users", user);

    window.location.href = "./index.html";

    
}
