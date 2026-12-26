const form = document.getElementById("feedbackForm");

const ratingMessages = {
    "5": "🤩 Amazing! We're so happy you loved it!",
    "4": "😍 Wonderful! Thanks for your love!",
    "3": "😊 Nice! Thanks for sharing!",
    "2": "😐 Thanks! We'll try to improve!",
    "1": "🥺 Sorry! We'll work harder to improve!"
};

// Cute emoji reactions
document.querySelectorAll('input[name="rating"]').forEach(radio => {

    radio.addEventListener("change", function() {

        document.getElementById("ratingMessage").innerText =
            ratingMessages[this.value];

    });

});

// AWS API connection
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const selectedRating = document.querySelector(
        'input[name="rating"]:checked'
    );

    if (!selectedRating) {
        alert("Please select a rating!");
        return;
    }

    const feedback = {
        name: document.getElementById("name").value,
        department: document.getElementById("department").value,
        rating: selectedRating.value,
        comments: document.getElementById("comments").value
    };

    const apiURL = "https://4bgoudadxf.execute-api.ap-south-1.amazonaws.com/feedback";

    const button = form.querySelector("button");
    const message = document.getElementById("message");

    button.disabled = true;
    button.innerText = "Submitting... 💜";

    try {

        const response = await fetch(apiURL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(feedback)
        });

        const result = await response.json();

        if (response.ok) {

            message.innerText = "🎉 Thank you! Your feedback has been saved successfully! 💜";

            form.reset();

            document.getElementById("ratingMessage").innerText =
                "Choose a rating to share your reaction 💜";

        } else {

            message.innerText = "Error: " + (result.error || "Unable to save feedback");

        }

    } catch (error) {

        message.innerText = "Connection error! Please try again.";

        console.error(error);

    } finally {

        button.disabled = false;
        button.innerText = "Submit My Feedback 💜";

    }

});