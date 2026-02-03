    <?php
    header("Access-Control-Allow-Origin: *");//cho phep cac domain truy cap vao file nay
    header("Access-Control-Allow-Headers:Content-Type");//cho phep phia frontend gui du lieu dang json
    header("Access-Control-Allow-Methods:DELETE,OPTIONS,POST,GET");
    header("Content-Type:application/json");//bao hieu se tra ve dang json
    include 'db.php';
    //doc duc lieu phai client

    $id=intval($_GET['id']);
    $stmt=$conn->prepare("delete from shopping where id =?");
    $stmt->bind_param("i",$id);
    if($stmt->execute())
    {
        echo json_encode([
            "success"=>true,
            "message"=>"xoa don hang thanh cong"
        ]);
    }
    else
    {
        echo json_encode([
            "success"=>false,
            "message"=>"xoa don hang that bai"
        ]);
    }
    $stmt->close();
    $conn->close();
    ?>