const users = [
    {
        name: "Karan",
        description: "Frontend Developer",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500"
    },
    {
        name: "Rahul",
        description: "Backend Developer",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500"
    },
    {
        name: "Preeti",
        description: "UI/UX Designer",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500"
    },
    {
        name: "Anjali",
        description: "React Developer",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500"
    },
    {
        name: "Aman",
        description: "Java Developer",
        image: "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=500"
    },
    {
        name: "Rohit",
        description: "Python Developer",
        image: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=500"
    }
];






function showUser(arr){
  arr.forEach((user)=>{
        document.querySelector(".cards").innerHTML = "";



    arr.forEach(function (user) {

        const card = document.createElement("div");
        card.classList.add("card");

        const img = document.createElement("img");
        img.src = user.image;
        img.classList.add("bg-img");

        const content = document.createElement("div");
        content.classList.add("content");

        const heading = document.createElement("h3");
        heading.textContent = user.name;

        const paragraph = document.createElement("p");
        paragraph.textContent = user.description;

        content.appendChild(heading);
        content.appendChild(paragraph);

        card.appendChild(img);
        card.appendChild(content);
document.querySelector(".cards").appendChild(card)


    });

    
  })
}


    showUser(users);



 let inp=document.querySelector(".inp");


 inp.addEventListener("input",()=>{
  let newUser=users.filter(function (user){
    return user.name.toLowerCase().includes(inp.value.toLowerCase());
  })
showUser(newUser);


 })

 





