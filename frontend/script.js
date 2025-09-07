
const API_URL = 'http://localhost:5000/api/user';

const getDataBtn = document.getElementById('getDataBtn');
const resultDiv = document.getElementById('result');    
getDataBtn.addEventListener('click', async()=>{
    try{
        const response = await fetch(`${API_URL}/get-user`);
        const data = await response.json();
        console.log(data);
        resultDiv.innerHTML = data.user.map((e)=>{
            return `<p>ID : ${e._id} | Name: ${e.name} | Email: ${e.email} | Phone No: ${e.phoneno} | Age: ${e.age}</p> `;
        });
    }catch(error){  
        console.log("Error:", error);
    }
});

const postDataBtn = document.getElementById('dataForm');

postDataBtn.addEventListener('submit', async(event)=>{
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phoneno = document.getElementById('phoneno').value;
    const age = document.getElementById('age').value;

    const userData = {
        name,
        email,
        phoneno,
        age
    };

    try{
        const response = await fetch(`${API_URL}/post-user`,{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });
        
        const data = await response.json(); 
        console.log(data);
        alert(data.message);
    }catch(error){
        console.log("Error:", error);
        alert("Error: " + error.message);
    }
});

const updateDataBtn = document.getElementById('updatedataForm');

updateDataBtn.addEventListener('submit', async(event)=>{
    event.preventDefault();

    const name = document.getElementById('updated_name').value;
    const email = document.getElementById('updated_email').value;
    const phoneno = document.getElementById('updated_phoneno').value;
    const age = document.getElementById('updated_age').value;
    const id = document.getElementById('update_id').value;

    const userData = {
        name,
        email,
        phoneno,
        age
    };

    try{
        const response = await fetch(`${API_URL}/update-user/${id}`,{
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });
        
        const data = await response.json(); 
        console.log(data);
        alert(data.message);
    }catch(error){
        console.log("Error:", error);
        alert("Error: " + error.message);
    }
});

const deleteDataBtn = document.getElementById('deleteForm');

deleteDataBtn.addEventListener('submit', async(event)=>{
    event.preventDefault();
    const deleteid = document.getElementById('delete_id').value;
    try {
        const res = await fetch(`${API_URL}/delete-user/${deleteid}`,{
            method: 'DELETE',
            
        })
        const data = await res.json();
        console.log(data);
        alert(data.message);
    } catch (error) {
        console.log("Error:", error);
        alert("Error: " + error.message);
    }
})

