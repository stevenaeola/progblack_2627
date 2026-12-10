window.addEventListener('click', async function(event){
  let response = await fetch('http://127.0.0.1:8090/musicals/list');
  let body = await response.text();
  let musicals = JSON.parse(body)
  for (let musical of musicals){
    document.getElementById('musicals_list').innerHTML+=
      `<li> ${musical}</li>\n`
  }
});

let newmf = document.getElementById('new_musicals_form')

newmf.addEventListener('submit', async function(event)
{
  event.stopPropagation();
  event.preventDefault();
  let data = new FormData(newmf);
  let data_obj = Object.fromEntries(data);
  let data_json = JSON.stringify(data_obj);
  console.log(data_json);
  const response = await fetch('/musicals/new',
    {
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
          },
        body: data_json
    });
        if(response.ok){
        const responseBody = await response.text();
        console.log("response from POST: ", responseBody)
    }
    else{
        alert('Problem with POST request ' + response.statusText);
    }

})
