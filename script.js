const student_data = {
  'name': "Abigail",
  'country': "UK",
  'school': 'Codingal',
  'scores': {
    'Math': 90,
    'English': 95,
    'Science': 85,
    'Coding':92
  }
}

function displayDetails() {
  document.getElementById('name').textContent = student_data.name ? student_data.name : 'generating...' 
  document.getElementById('country').textContent = student_data['country'] ? student_data.country : 'generating...'
  document.getElementById('school').textContent = student_data.school ? student_data.school : 'generating...'
  let total_score = student_data.scores.Math + student_data.scores.English + student_data.scores.Science + student_data.scores.Coding 
  document.getElementById('total').textContent = total_score ? total_score : 'generating...'

  let percentage = total_score/4
  if (percentage > 90) {
    document.getElementById('grade').textContent = 'Grade A'
  }
  else if (percentage > 80 && percentage < 90) {
    document.getElementById('grade').textContent = 'Grade B'
  }
  else {
    document.getElementById('grade').textContent = 'Fail'
  }
  
}
