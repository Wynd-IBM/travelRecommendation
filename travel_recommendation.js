const btnSearch = document.getElementById('btnSearch');

function searchRecommend() {
    const input = document.getElementById('recommendInput').value.toLowerCase();
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = '';

    fetch('travel_recommendation_api.json')
      .then(response => response.json())
      .then(data => {
        const recommendation = data.countries.find(item => item.name.toLowerCase() === input);
        

        if (recommendation) {
          //const cities = recommendation.name;
          resultDiv.innerHTML += `<h2>${recommendation.name}</h2>`;
          recommendation.cities.forEach(city => {
            const cityName = city.name;
            const cityImage = city.imageUrl;
            const cityDesc = city.description;
            
            resultDiv.innerHTML += `<img src="${cityImage}" alt="hjh1003">`;
            resultDiv.innerHTML += `<p><strong>cities:</strong> ${cityName}</p>`;
            resultDiv.innerHTML += `<p><strong>cities description:</strong> ${cityDesc}</p>`;
          });          
        } else {
          resultDiv.innerHTML = 'Recommendation not found.';
        }
      })
      .catch(error => {
        console.error('Error:', error);
        resultDiv.innerHTML = 'An error occurred while fetching data.';
      });
  }

btnSearch.addEventListener('click', searchRecommend);