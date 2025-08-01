let tasks = [];
let baseUrl = "https://vica-post-api.vercel.app/api/posts";
const postModal = document.querySelector(".post-modal");
const tbody=document.getElementById("table-content");
let InputTitle= document.getElementById("nameInput")
let InputDescription = document.getElementById('descInput')
const form = document.getElementById('form')
let idEdit 

// Toggle Modal
function togglePostModal() {
  postModal.classList.toggle("post-modal-active");
}

function resetForm() {
  InputTitle.value='';
  InputDescription.value='';
  idEdit=null
}

function read() {
  if (tasks.length == 0){
    tbody.innerHTML = `
      <tr>
        <td class='empty'><h1>No Posts Found!</h1></td>
      </tr>
    `;
    return;
  }
  tbody.innerHTML = "";
  tasks.forEach(task => {
    tbody.innerHTML += `
    <tr>
      <td>${task.id}</td>
      <td>${task.title}</td>
      <td>${task.description}</td>
      <td class="table-actions">
        <button onclick = 'getPostInfo(${task.id})'>
          <img src="./assets/imgs/edit.svg" alt="edit-icon" />
        </button>
        <button onclick='deleteIcon(${task.id})' class="delete-btn">
          <img src="./assets/imgs/trash.svg" alt="delete-icon" />
        </button>
      </td>
    </tr>
    `;
  });  
}


async function  readTasks () {
  tasks = await fetch(baseUrl , {
    method:"GET",
  });
  tasks = await tasks.json();
  read();
}

async function add (event) {
  event.preventDefault();
  let post={
        title:InputTitle.value,
        description: InputDescription.value
  }
  await fetch(baseUrl , {
      method:"POST",
      headers:{
        "Content-Type": "application/json",
      },
      body:JSON.stringify(post),
    })
    .then(response => response.json())
    .then(response => console.log(response))
    .catch(error => console.log(error));
    togglePostModal();
    readTasks();
}


async function getPostInfo(id) {
  idEdit=id
  fetch(`https://vica-post-api.vercel.app/api/posts/${id}`)
  .then(res => res.json())
  .then(res =>
    {
    InputTitle.value = res.title,
    InputDescription.value = res.description
    togglePostModal();
    })
  .catch(error => console.log(error));
}



form.addEventListener('submit', event=>{
  event.preventDefault();
  let post={
        title:InputTitle.value,
        description: InputDescription.value
  }
  if (idEdit) {
    fetch(`https://vica-post-api.vercel.app/api/posts/${idEdit}`, {
      method:"PUT",
      headers:{
        "Content-Type": "application/json",
      },
      body:JSON.stringify(post),
    })
    .then(()=>{
      togglePostModal();
      resetForm();
      readTasks();
    })
    .catch(error => console.log(error));
  }else{
    fetch(baseUrl , {
      method:"POST",
      headers:{
        "Content-Type": "application/json",
      },
      body:JSON.stringify(post),
    })
    .then(()=>{
      togglePostModal();
      resetForm();
      readTasks();
    })
    .catch(error => console.log(error));
  }
})


async function deleteIcon (id) {
  await fetch(`https://vica-post-api.vercel.app/api/posts/`+id , {
    method:"DELETE",
  })
  .then(resp => console.log(resp))
  .then(resp => console.log(resp))
  .catch(er => console.log(er));
  readTasks();
}


readTasks()

