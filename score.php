<?php

if(isset($_POST['score'])) {

    $score = $_POST['score'];

    $file = fopen("scores.txt", "a");

    fwrite($file, "Score: " . $score . "\n");

    fclose($file);

    echo "Score Saved";
}

?>