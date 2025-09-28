async function getDetails(){
    document.querySelector(".loader-container").classList.add('d-none');
    const params = new URLSearchParams(window.location.search);
    const userId =  params.get("id");
    const {data} = await axios.get(`http://ums12.runasp.net/api/users/${userId}`);
    console.log(data);

    document.querySelector(".user-id").textContent =  userId;
    document.querySelector(".user-name").textContent =  data.data.name;
    document.querySelector(".user-email").textContent =  data.data.email;
    document.querySelector(".user-phone").textContent =  data.data.age;
}

getDetails();