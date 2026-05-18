let dataEdit = null;

$("#btnTambah").on("click", function() {

    const tugas = $("#inputTugas").val();
    const tanggal = $("#inputTanggal").val();
    const status = $("#inputStatus").val();

    if(tugas === "" || tanggal === "") {
        alert("Data harus dimasukkan!");
        return;
    }

    if(dataEdit) {
        dataEdit.find(".nama").html(tugas);
        dataEdit.find(".tanggal").html("Tanggal: " + tanggal);
        
        const elStatus = dataEdit.find(".status");
        elStatus.html("Status: " + status);
        
        if (status === "Selesai") {
            elStatus.removeClass("pengerjaan").addClass("selesai");
        } else {
            elStatus.removeClass("selesai").addClass("pengerjaan");
        }

        dataEdit = null;
        $(this).html("Tambah Data");
        
    } else {
        const listbaru = $("<li></li>");
        
        let classStatus = status === "Selesai" ? "selesai" : "pengerjaan";

        listbaru.html(`
            <div class="info">
                <h3 class="nama">${tugas}</h3>
                <p class="tanggal">Tanggal: ${tanggal}</p>
                <p class="status ${classStatus}">
                    Status: ${status}
                </p>
            </div>

            <div class="aksi">
                <button class="edit">Edit</button>
                <button class="hapus">Hapus</button>
            </div>
        `);

        $("#daftarTugas").append(listbaru);

        listbaru.find(".hapus").on("click", function() {
            listbaru.remove();
        });
        
        listbaru.find(".edit").on("click", function() {
            $("#inputTugas").val(listbaru.find(".nama").html());
            $("#inputTanggal").val(listbaru.find(".tanggal").html().replace("Tanggal: ", ""));
            $("#inputStatus").val(listbaru.find(".status").html().replace("Status: ", "").trim());

            dataEdit = listbaru;
            $("#btnTambah").html("Update Data");    
        });
    }

    $("#inputTugas").val("");
    $("#inputTanggal").val("");
    $("#inputStatus").val("Pengerjaan"); 
});