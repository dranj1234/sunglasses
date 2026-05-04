function setup(){
canvas = createCanvas(300, 300);
canvas.center()

}

function take_snapshot(){
    save("canvas.png");

}

function setup(){
    canvas = createCanvas(300, 300);
    canvas.center();
    video = createCapture(VIDEO);
    video.size(300, 300);
    video.hide();  
    
    poseNet = ml5.poseNet(video, modelLoaded);
    poseNet.on('pose',gotPoses);
}

function modelLoaded(){
    console.log('PoseNet Is Initialized')
}

function preload(){
    glasses = loadImage("glasses.png")

}

LeftEye = 0
RightEye = 0



    function draw(){
        image(video,0,0,300,300);
        image(glasses,LeftEye,RightEye,120,80);
    }

    function take_snapshot(){
        save('myFilterImage.png');
    }

    function gotPoses(results)
    {
        if(results.length>0)
        {
            console.log(results);
            console.log("Right Eyex = " + results[0].pose.rightEye.x);
            console.log("Right Eyey = " + results[0].pose.rightEye.y);
            LeftEye = results[0].pose.rightEye.x-50;
            RightEye = results[0].pose.rightEye.y-25;
        }
    }

