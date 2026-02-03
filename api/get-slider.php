<?php
header("Access-Control-Allow-Origin: *"); //cho phep moi domain deu co the gui request den file php nay
header("Access-Control-Allow-Headers: Content-Type"); //cho phep gui yeu cau dang json
header("Access-Control-Allow-Methods:POST, GET,OPTIONS");
header("Content-Type: application/json"); // bao hieu la se tra ve dang json
include 'db.php';

        $sql = "select * from slider";
        $result = $conn->query($sql);
        $sliders = [];
        while ($row = $result->fetch_assoc()) {
            $sliders[] = $row;     
        }

        echo json_encode($sliders);
$conn->close();
