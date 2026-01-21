document.getElementById('bmiForm').addEventListener('submit', function(e) { 
  e.preventDefault();
  const weight = parseFloat(document.getElementById('weight').value);
  const height = parseFloat(document.getElementById('height').value) / 100; // Convert cm to meters
  const bmi = (weight / (height * height)).toFixed(2); 

  let category = '';
  let nutrition = '';
  let exercises = '';
  
  if (bmi < 18.5) {
      category = 'Underweight';
      nutrition = `<strong>1. Increase Caloric Intake:</strong> Focus on nutrient-dense, high-calorie foods.<br>
      <strong>2. Eat Frequent, Balanced Meals:</strong> Consume 5–6 smaller meals daily.<br>
      <strong>3. Add Healthy Fats:</strong> Include avocados, nuts, seeds, and olive oil.<br>
      <strong>4. Prioritize Protein:</strong> Opt for eggs, lean meats, dairy, and legumes.<br>
      <strong>5. Choose Whole Grains:</strong> Use oats, brown rice, and whole-grain bread.<br>
      <strong>6. Add Calorie-Dense Toppings:</strong> Use nut butter, cheese, or seeds.<br>
      <strong>7. Drink Smoothies and Shakes:</strong> Add Greek yogurt and fruits.<br>
      <strong>8. Avoid Empty Calories:</strong> Avoid junk food; choose nutrient-rich options.<br>
      <strong>9. Include Iron and Zinc:</strong> Eat leafy greens, beans, and nuts.<br>
      <strong>10. Consult a Dietitian:</strong> Tailor your diet to your needs.<br>`;
      exercises = `<strong>1. Weight Training:</strong> Focus on compound lifts like squats and deadlifts.<br>
      <strong>2. Yoga:</strong> Improve flexibility and strength.<br>
      <strong>3. Pilates:</strong> Enhance core stability.<br>
      <strong>4. Swimming:</strong> Build muscle with low impact.<br>
      <strong>5. Resistance Bands:</strong> Use for strength training.<br>
      <strong>6. Light Cardio:</strong> Walk or cycle at a low intensity.<br>
      <strong>7. Stretching:</strong> Improve posture and flexibility.<br>
      <strong>8. Bodyweight Exercises:</strong> Use push-ups, planks, and lunges.<br>
      <strong>9. Dance Classes:</strong> Fun way to build endurance.<br>
      <strong>10. Monitor Progress:</strong> Track strength and muscle growth.<br>`;
  } else if (bmi < 24.9) {
      category = 'Normal';
      nutrition = `<strong>1. Maintain Balance:</strong> Include proteins, carbs, and healthy fats.<br>
      <strong>2. Eat Whole Foods:</strong> Choose unprocessed options.<br>
      <strong>3. Stay Hydrated:</strong> Drink 2–3 liters of water daily.<br>
      <strong>4. Control Portions:</strong> Avoid overeating.<br>
      <strong>5. Include Fiber:</strong> Eat fruits, vegetables, and legumes.<br>
      <strong>6. Avoid Sugary Drinks:</strong> Opt for water or herbal teas.<br>
      <strong>7. Consume Healthy Fats:</strong> Use nuts, seeds, and avocados.<br>
      <strong>8. Include Calcium and Vitamin D:</strong> Strengthen bones.<br>
      <strong>9. Avoid Late-Night Snacking:</strong> Maintain meal timing.<br>
      <strong>10. Monitor Nutrient Intake:</strong> Track your daily needs.<br>`;
      exercises = `<strong>1. Aerobic Exercise:</strong> Jogging, swimming, or brisk walking.<br>
      <strong>2. Strength Training:</strong> Two sessions per week to build muscle.<br>
      <strong>3. Stretching:</strong> Incorporate yoga or Pilates.<br>
      <strong>4. Core Workouts:</strong> Planks, crunches, and leg raises.<br>
      <strong>5. Cycling:</strong> Good for cardiovascular health.<br>
      <strong>6. Group Classes:</strong> Zumba, aerobics, or dance.<br>
      <strong>7. Hiking:</strong> Engage in nature-based workouts.<br>
      <strong>8. Swimming:</strong> Low-impact cardio.<br>
      <strong>9. Play Sports:</strong> Basketball, tennis, or soccer.<br>
      <strong>10. Maintain Consistency:</strong> Exercise 4–5 times per week.<br>`;
  } else if (bmi < 29.9) {
      category = 'Overweight';
      nutrition = `<strong>1. Control Portions:</strong> Use smaller plates and bowls.<br>
      <strong>2. Prioritize Vegetables:</strong> Fill half your plate with veggies.<br>
      <strong>3. Eat Lean Proteins:</strong> Choose fish, poultry, or legumes.<br>
      <strong>4. Avoid Processed Foods:</strong> Cut back on snacks and sugary items.<br>
      <strong>5. Limit Added Sugars:</strong> Avoid desserts and sugary drinks.<br>
      <strong>6. Increase Fiber Intake:</strong> Whole grains, fruits, and beans.<br>
      <strong>7. Stay Hydrated:</strong> Drink water before meals.<br>
      <strong>8. Plan Meals:</strong> Prepare healthy meals ahead of time.<br>
      <strong>9. Avoid Emotional Eating:</strong> Recognize hunger cues.<br>
      <strong>10. Consult a Nutritionist:</strong> Get personalized guidance.<br>`;
      exercises = `<strong>1. Brisk Walking:</strong> 30 minutes daily.<br>
      <strong>2. Cycling:</strong> Burn calories efficiently.<br>
      <strong>3. Strength Training:</strong> Build metabolism-boosting muscle.<br>
      <strong>4. Swimming:</strong> Joint-friendly cardio.<br>
      <strong>5. Group Fitness Classes:</strong> Engage in guided sessions.<br>
      <strong>6. Stair Climbing:</strong> Easy and effective.<br>
      <strong>7. Yoga:</strong> Manage stress and improve flexibility.<br>
      <strong>8. HIIT:</strong> Short bursts of high-intensity exercise.<br>
      <strong>9. Dancing:</strong> Fun and calorie-burning.<br>
      <strong>10. Track Progress:</strong> Use fitness apps to stay motivated.<br>`;
  } else {
      category = 'Obese';
      nutrition = `<strong>1. Reduce Calories:</strong> Adopt a calorie deficit.<br>
      <strong>2. Prioritize Vegetables:</strong> Bulk meals with low-calorie options.<br>
      <strong>3. Avoid Sugary Foods:</strong> Reduce desserts and sweet drinks.<br>
      <strong>4. Include Lean Proteins:</strong> Promote satiety with healthy proteins.<br>
      <strong>5. Choose Whole Grains:</strong> Eat fiber-rich grains.<br>
      <strong>6. Healthy Snacking:</strong> Choose nuts or yogurt.<br>
      <strong>7. Stay Hydrated:</strong> Drink water regularly.<br>
      <strong>8. Plan and Prep Meals:</strong> Avoid impulse eating.<br>
      <strong>9. Avoid Fast Food:</strong> Opt for homemade meals.<br>
      <strong>10. Seek Professional Help:</strong> Consult a dietitian.<br>`;
      exercises = `<strong>1. Low-Impact Cardio:</strong> Walking or swimming.<br>
      <strong>2. Strength Training:</strong> Use resistance bands or machines.<br>
      <strong>3. Chair Exercises:</strong> Ideal for limited mobility.<br>
      <strong>4. Aqua Aerobics:</strong> Joint-friendly workouts.<br>
      <strong>5. Yoga:</strong> Enhance flexibility and mindfulness.<br>
      <strong>6. Cycling:</strong> Stationary or outdoor.<br>
      <strong>7. Stretching:</strong> Reduce stiffness.<br>
      <strong>8. Monitor Intensity:</strong> Keep workouts moderate.<br>
      <strong>9. Gradual Progression:</strong> Increase intensity over time.<br>
      <strong>10. Professional Guidance:</strong> Work with a fitness trainer.<br>`;
  }

  localStorage.setItem('bmi', bmi);
  localStorage.setItem('bmiCategory', category);
  localStorage.setItem('bmiNutrition', nutrition);
  localStorage.setItem('bmiExercises', exercises);
  window.location.href = 'bmi_result.html';
});
