document.getElementById("get_musicals").addEventListener('click', async function(event){
  let response = await fetch('http://127.0.0.1:8090/musicals/list');
  let body = await response.text();
  let musicals = JSON.parse(body)
  for (let musical of musicals){
    document.getElementById('musicals_list').innerHTML+=
      `<li> ${musical}</li>\n`
  }
});