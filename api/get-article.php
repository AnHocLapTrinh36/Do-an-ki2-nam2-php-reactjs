<?php
header("Access-Control-Allow-Origin: *"); //cho phep moi domain co the truy cap den file nay
header("Access-Control-Allow-Headers:Content-Type"); //cho phep gui cac header dac biet
header("Access-Control-Allow-Methods:GET,OPTIONS");
header("Content-Type:application/json"); //bao hieu se tra ve dang json
include 'db.php';
if (isset($_GET['all'])) {
    $sql = "select * from article  ";
    $result = $conn->query($sql);
    $articles = [];
    while ($row = $result->fetch_assoc()) {
        $articles[] = $row;
    }
    echo json_encode($articles);

    $conn->close();
    return;
}
if (isset($_GET['id'])) {
    $id = intval($_GET['id']);
    $stmt = $conn->prepare("select * from article where id =?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $result = $stmt->get_result();
    echo json_encode($result->fetch_assoc());
    $stmt->close();
    $conn->close();
    return;
}
if (isset($_GET['article'])) {
    $sql = "select * from article order by created_at desc limit 3";
    $result = $conn->query($sql);
    $res = [];
    while ($r = $result->fetch_assoc()) {
        $res[] = $r;
    }
    echo json_encode($res);
    $conn->close();
    return;
}
if (isset($_GET['page'])) {
    $page = intval($_GET['page']);
    $offset = ($page - 1) * 3;
    $stmt = $conn->prepare("select * from article LIMIT 3 OFFSET ?");
    $stmt->bind_param("i", $offset);
    $stmt->execute();
    $result = $stmt->get_result();
    $articles = [];

    while ($article = $result->fetch_assoc()) {
        $articles[] = $article;
    }
    echo json_encode($articles);
    $stmt->close();
} else {
    $sql = "select * from article limit 3 ";
    $result = $conn->query($sql);
    $articles = [];
    while ($row = $result->fetch_assoc()) {
        $articles[] = $row;
    }
    echo json_encode($articles);
}
$conn->close();
