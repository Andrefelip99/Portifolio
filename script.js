const background = document.querySelector(".background-code");


const codes = [

"public class BackendDeveloper {",

"@SpringBootApplication",

"SpringApplication.run(App.class);",

"GET /api/users",

"POST /api/auth/login",

"SELECT * FROM database;",

"docker compose up",

"git push origin main",

'System.out.println("Hello World");',

"while(true){ coding(); }",

"Java Virtual Machine",

"Spring Security enabled",

"localhost:8080/api",

"HTTP 200 OK",

"JWT Authentication",

"Repository.save(entity);",

"return ResponseEntity.ok();",

"0101010101010101",

"{ backend:true }",

"<API_RESPONSE />",

"HashMap<String,Object>",

"private final Service service;",

"connection established...",

"loading modules..."

];




if(background){


    for(let i = 0; i < 200; i++){


        const code = document.createElement("span");


        code.innerText =
        codes[Math.floor(Math.random()*codes.length)];



        code.style.left =
        Math.random()*100 + "%";



        code.style.top =
        Math.random()*100 + "%";



        code.style.animationDuration =
        (8 + Math.random()*15) + "s";



        code.style.animationDelay =
        Math.random()*10 + "s";



        code.style.fontSize =
        (10 + Math.random()*18) + "px";



        code.style.opacity =
        (0.2 + Math.random()*0.6);



        background.appendChild(code);


    }


}