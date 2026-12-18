document.addEventListener("DOMContentLoaded", function () {

    // Find all course cards
    const courses = document.querySelectorAll(".course");

    // Add a click action to every course
    courses.forEach(function (course) {

        course.style.cursor = "pointer";

        course.addEventListener("click", function () {

            const title = course.querySelector("h3").textContent;

            showMessage(
                "You selected " + title + ". Lessons coming soon!"
            );

        });

    });

    // Display a message on the screen
    function showMessage(message) {

        let notice = document.getElementById("app-message");

        if (!notice) {

            notice = document.createElement("div");

            notice.id = "app-message";

            document.body.appendChild(notice);

        }

        notice.textContent = message;

        notice.style.background = "#E9B957";
        notice.style.color = "#101827";
        notice.style.padding = "15px";
        notice.style.margin = "15px";
        notice.style.borderRadius = "10px";
        notice.style.textAlign = "center";
        notice.style.fontWeight = "bold";

    }

});
