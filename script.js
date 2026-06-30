//alert("Script Loaded");
function calculateResult() {

     //alert("Button Clicked");

    let innovator = 0;
    let creator = 0;
    let leader = 0;
    let builder = 0;

    for (let i = 1; i <= 8; i++) {

        let answer = document.querySelector('input[name="q' + i + '"]:checked');

        if (!answer) {
            alert("Please answer all the questions!");
            return;
        }

        switch (answer.value) {

            case "innovator":
                innovator++;
                break;

            case "creator":
                creator++;
                break;

            case "leader":
                leader++;
                break;

            case "builder":
                builder++;
                break;
        }
    }

    let personality = "";
    let stream = "";
    let careers = "";

    if (innovator >= creator && innovator >= leader && innovator >= builder) {

        personality = "💡 The Innovator";
        stream = "Science (PCM)";
        careers = "Software Engineer, AI Engineer, Data Scientist, Web Developer";

    }

    else if (creator > innovator && creator > leader && creator > builder) {

        personality = "🎨 The Creator";
        stream = "Arts / Design";
        careers = "Graphic Designer, UI/UX Designer, Animator, Fashion Designer";

    }

    else if (leader > innovator && leader > creator && leader > builder) {

        personality = "👑 The Leader";
        stream = "Commerce";
        careers = "Entrepreneur, Business Manager, Marketing Manager, Banker";

    }

    else {

        personality = "🔧 The Builder";
        stream = "Diploma / Engineering";
        careers = "Mechanical Engineer, Civil Engineer, Automobile Engineer";

    }

    localStorage.setItem("personality", personality);
    localStorage.setItem("stream", stream);
    localStorage.setItem("careers", careers);

    window.location.href = "result.html";
}