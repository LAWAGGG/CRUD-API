function renderTable() {
    fetch('http://localhost:8000/api/jadwal')
        .then(response => response.json())
        .then(data => {
            console.log(data);
            if (data.status == 200) {
                let JadwalTable = document.getElementById('JadwalTable');
                JadwalTable.innerHTML = "";
                let element = ``;

                if (data.data.length == 0) {
                    element = `
              <tr>
                <td colspan="5" class="text-center">No Users Found</td>
              </tr>
              `;
                } else {

                    data.data.map((item, key) => {
                        element += `
                    <tr>
                        <td>${key + 1}</td>
                        <td>${item.nama}</td>
                        <td>${item.guru}</td>
                        <td>${item.jam}</td>
                        <td>
                            <button type="button" class="btn btn-danger" data-bs-toggle="modal" data-bs-target="#deleteUser-${item.id}">Hapus</button>
                            <button type="button" class="btn btn-warning" data-bs-toggle="modal" data-bs-target="#UpdateUser-${item.id}">Edit</button>
                            <div class="modal fade" id="deleteUser-${item.id}" tabindex="-1" aria-labelledby="deleteUser-${item.id}Label" aria-hidden="true">
                            <div class="modal-dialog">
                            <div class="modal-content">
                            <div class="modal-header">
                                  <h1 class="modal-title fs-5" id="deleteUser-${item.id}Label">Hapus</h1>
                                  <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div class="modal-body">
                             Apakah kamu yakin ingin menghapus?
                            </div>
                            <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Tidak</button>
                            <button onclick ="deleteUser(${item.id})" type = "button" class="btn btn-primary">Ya</button>
                            </div>
                           </div>
                          </div>
                        </div>

                         <div class="modal fade" id="UpdateUser-${item.id}" tabindex="-1" aria-labelledby="UpdateUser-${item.id}Label" aria-hidden="true">
                            <div class="modal-dialog">
                            <div class="modal-content">
                             <form onsubmit="AddUser(event);">
                    <div class="modal-header">
                        <h1 class="modal-title fs-5" id="AddUserLabel">Tambah Jadwal</h1>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <div class="mb-3">
                            <label for="nama" class="form-label">Nama</label>
                            <input type="text" value="${item.nama}" class="form-control" id="UpdateNama-${item.id}" placeholder="Masukkan nama" required>
                        </div>
                        <div class="mb-3">
                            <label for="guru" class="form-label">Guru</label>
                            <input type="text" value="${item.guru}" class="form-control" id="UpdateGuru-${item.id}" placeholder="Masukkan guru" required>
                        </div>
                        <div class="mb-3">
                            <label for="jam" class="form-label">Jam</label>
                            <input type="text" value="${item.jam}" class="form-control" id="UpdateJam-${item.id}" placeholder="Masukkan jam" required>
                        </div>
                    </div>
                    <div class="modal-footer">
                         <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Tidak</button>
                            <button onclick ="updateUser(event,${item.id})" type = "button" class="btn btn-primary">Ya</button>
                    </div>
                </form>
                            <div class="modal-footer">
                           
                            </div>
                           </div>
                          </div>
                        </div>
                            </td>
                    </tr>
                `;
                    });
                }



                JadwalTable.innerHTML = element;
            }
            else {
                console.error(data.message);
            }
        })
        .catch(error => {
            console.log(error);
        })
}
renderTable();


function deleteUser(id) {

    fetch(`http://localhost:8000/api/jadwal/destroy.php?id=${id}`, {
        method: 'DELETE'
    })
        .then(response => response.json())
        .then(result => {
            console.log(result);
            renderTable();

            let modalEl = document.getElementById(`deleteUser-${id}`);
            let modal = bootstrap.Modal.getInstance(modalEl);
            modal.hide();
        });
}


function AddUser(event) {
    event.preventDefault()
    let nama = document.getElementById("nama").value
    let guru = document.getElementById("guru").value
    let jam = document.getElementById("jam").value

    fetch(`http://localhost:8000/api/jadwal/store.php`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            "nama": nama,
            "guru": guru,
            "jam": jam
        })
    })
        .then(response => response.json())
        .then(result => {
            console.log(result);
            renderTable()

            let modalEl = document.getElementById("AddUser");
            let modal = bootstrap.Modal.getInstance(modalEl);
            modal.hide();
        })
}

function updateUser(event, id) {
    event.preventDefault()
      let nama = document.getElementById(`UpdateNama-${id}`).value;
    let guru = document.getElementById(`UpdateGuru-${id}`).value;
    let jam = document.getElementById(`UpdateJam-${id}`).value;

    fetch(`http://localhost:8000/api/jadwal/update.php?id=${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            "nama": nama,
            "guru": guru,
            "jam": jam
        })
    })
        .then(response => response.json())
        .then(result => {
            console.log(result);
            renderTable()

            let modalEl = document.getElementById(`UpdateUser-${id}`);
            let modal = bootstrap.Modal.getInstance(modalEl);
            modal.hide();
        })
}
