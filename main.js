async function getUsers() {

    try{
    const { data } = await axios.get("http://ums12.runasp.net/api/users");
    //console.log("data from backend", data);
    console.log(data.message);
    let html = "";
    for (let i = 0; i < data.data.length; i++) {
        html += `
            <tr>
                <td>${data.data[i].id}</td>
                <td>${data.data[i].name}</td>
                <td>${data.data[i].email}</td>
                <td>${data.data[i].age}</td>

                <td class = "d-flex gap-15 justify_content_center">
                <a class="detials" href="details.html?id=${data.data[i].id}"> Details </a>
                <button class="delete" onclick = "deleteUser(${data.data[i].id})">Delete</button>
                <a class="update" href="update.html?id=${data.data[i].id}&name=${data.data[i].name}&email=${data.data[i].email}&age=${data.data[i].age}"> Update </a> </td>
            </tr>
        `;
    }

    document.querySelector(".users .users-data").innerHTML = html;
    document.querySelector(".loader-container").classList.add('d-none');
    } catch(e)
    {
        alert("error loading")
        console.log(e.message);
        document.querySelector(" .text-danger").textContent ="try again";
    }finally{
        document.querySelector(".loader-container").classList.add('d-none');
    }
}

getUsers();

async function deleteUser(id){
    let timerInterval;
Swal.fire({
  title: "Deleting The User..",
  html: "The User will be deleted in <b></b> milliseconds.",
  timer: 2000,
  timerProgressBar: true,
  didOpen: () => {
    Swal.showLoading();
    const timer = Swal.getPopup().querySelector("b");
    timerInterval = setInterval(() => {
      timer.textContent = `${Swal.getTimerLeft()}`;
    }, 100);
  },
  willClose: () => {
    clearInterval(timerInterval);
  }
}).then((result) => {
  /* Read more about handling dismissals below */
  if (result.dismiss === Swal.DismissReason.timer) {
    console.log("I was closed by the timer");
  }
  });
    const response = await axios.delete(`http://ums12.runasp.net/api/users/${id}`)
    location.reload();
}