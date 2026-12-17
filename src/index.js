var teams = [
    {
        group: "Gr.1",
        members:"Adela, Nicolae,Viorel",
        name:'Demo 1',
        url:'http://example.com'
    },
    {
        group: "Gr.2",
        members:"Darius, Nicolae, Flaviu",
        name:'Demo',
        url:'http://example.com'
    }
];

function createTable() {
    const tableTpl = `
<table border="1">
  <thead>
    <tr>
      <th>Group</th>
       <th>Members</th>
       <th>Project Name</th>
       <th>Project URL</th>
    </tr>
  </thead>
  <tbody>
  </tbody>
</table>
`;
console.log(tableTpl);

document.body.innerHTML = tableTpl;
}

function inputData() {

    const r = teams.map((team) => {
        
    const row = `<tr>
    
        <td>${team.group}</td>
        <td>${team.members}</td>
        <td>${team.name}</td>
        <td>${team.url}</td>
    </tr>`;
    return row;
    
});
document.querySelector('tbody').innerHTML = r.join('');
}

createTable();
inputData();