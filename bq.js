document.getElementById('quizForm').addEventListener('submit', function (event) {
    event.preventDefault();
  
    const answerCount = {
      endomorph: 0,
      mesomorph: 0,
      ectomorph: 0
    };
  
    // Collect and count answers for each body type
    const formData = new FormData(event.target);
    for (let answer of formData.values()) {
      if (answerCount.hasOwnProperty(answer)) {
        answerCount[answer]++;
      }
    }
  
    // Determine body type based on highest score
    let bodyType = Object.keys(answerCount).reduce((a, b) =>
      answerCount[a] > answerCount[b] ? a : b
    );
  
    // Redirect to result page with the determined body type
    window.location.href = `result.html?bodyType=${bodyType}`;
  });
  