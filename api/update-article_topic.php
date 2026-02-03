    <?php
    header("Access-Control-Allow-Origin: *");//cho phep cac domain khac gui request den file nay 
    header("Access-Control-Allow-Headers: Content-Type");//cho phep cac trang khac gui cac headers dat biet
    header("Access-Control-Allow-Methods:PUT,POST,OPTIONS");
    header("Content-Type: application/json");//bao hieu la se tra ve dang json
    include 'db.php';
    //lay du lieu tu body co yeu cau
    $data=json_decode(file_get_contents("php://input"),true);
    if(isset($data['id'])&&isset($data['name'])){
        $id=intval($data['id']);
        $name=$data['name'];
    $stmt=$conn->prepare("update article_topic set topic=? where id = ?");
    $stmt->bind_param("si",$name,$id); 
        if($stmt->execute())
        {
            echo json_encode([
                "success"=>true,
                "message"=>"cap nhat chu de bai viet thanh cong"
            ]);
        }
        else
        {
            echo json_encode([
                "success"=>false,
                "message"=>"cap nhat chu de bai viet that bai:".$stmt->error,
            ]);
        }
        $stmt->close();
    }
    else{
        echo json_encode([
            "success"=>false,
            "message"=>"thieu du lieu can thiet de cap nhat"
        ]);
    }

    $conn->close();
    ?>