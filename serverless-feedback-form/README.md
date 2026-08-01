# Serverless Feedback Form (HTML/CSS/JS + AWS)

A feedback form where the frontend is plain HTML/CSS/JS, and the backend is
entirely serverless — no Express, no traditional server running 24/7. AWS
handles all of that for you.

## How it works
```
Browser (HTML/CSS/JS)  --->  API Gateway  --->  Lambda function  --->  DynamoDB
     (your form)          (the "door" in)      (the actual logic)     (where data is saved)
```

- You fill the form and hit submit.
- JavaScript sends that data to an API Gateway URL.
- API Gateway triggers a Lambda function (just one small piece of code, not a full server).
- That function saves the feedback into a DynamoDB table (a fully managed database, no setup needed).

Everything here is done through the **AWS Console** (just clicking around in
the browser) — no command line or CLI tools required.

## Setup steps (all done on the AWS Console)

### 1. Create a DynamoDB table
1. Search "DynamoDB" in the AWS Console → **Create table**.
2. Table name: `FeedbackTable`
3. Partition key: `id` (type: String)
4. Leave everything else default → **Create table**.

### 2. Create the Lambda function
1. Search "Lambda" in the AWS Console → **Create function**.
2. Choose "Author from scratch".
3. Function name: `feedbackHandler`
4. Runtime: Node.js 20.x (or latest available)
5. Click **Create function**.
6. In the code editor, delete everything and paste the code from `lambda/index.js` in this project.
7. Click **Deploy** (top of the code editor).

### 3. Give the Lambda function permission to write to DynamoDB
1. On your Lambda function's page, go to the **Configuration** tab → **Permissions**.
2. Click the execution role link (opens IAM).
3. Click **Add permissions** → **Attach policies**.
4. Search and attach `AmazonDynamoDBFullAccess` (fine for learning; in production you'd scope this to just the one table).

### 4. Create an API Gateway to connect your frontend to Lambda
1. Search "API Gateway" in the AWS Console → **Create API** → choose **HTTP API** → **Build**.
2. Add integration: choose **Lambda**, select your `feedbackHandler` function.
3. Configure route: Method `POST`, path `/feedback`.
4. Click through and **Create**.
5. Once created, go to **CORS** settings for your API and allow all origins (`*`) — this lets your website (hosted anywhere) call this API.
6. Copy the **Invoke URL** shown on your API's main page (it'll look like `https://xxxxx.execute-api.ap-south-1.amazonaws.com`).

### 5. Connect the frontend to your API
1. Open `frontend/script.js`.
2. Replace `PASTE_YOUR_API_GATEWAY_URL_HERE` with your Invoke URL + `/feedback` at the end.
   Example: `https://xxxxx.execute-api.ap-south-1.amazonaws.com/feedback`

### 6. Run it locally to test
Just open `frontend/index.html` in your browser and submit the form. If everything is set up right, it should say "thanks for your feedback!" — and you'll be able to see the new entry appear in your DynamoDB table (DynamoDB console → Tables → FeedbackTable → Explore table items).

### 7. (Optional) Host the frontend on S3 too
1. Create an S3 bucket, enable "Static website hosting" in its properties.
2. Upload `index.html`, `style.css`, `script.js` to the bucket.
3. Make the bucket public (or use a bucket policy) so the site is viewable.
4. You'll get a public URL you can share — your feedback form is now fully live on the internet, frontend and backend both on AWS.

## Why this project is a good fit if you don't know Node/Express yet
There's no traditional server code here — `lambda/index.js` is just **one
plain function** (`exports.handler`), not a framework like Express with
routing, middleware, etc. AWS Lambda takes care of everything a server would
normally do (starting up, staying online, handling requests) automatically.
