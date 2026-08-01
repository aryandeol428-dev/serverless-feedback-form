// this is the code you paste directly into the AWS Lambda console
// it's just one function, no server setup or framework needed

const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, PutCommand } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const TABLE_NAME = "FeedbackTable"; // must match the DynamoDB table name you create

exports.handler = async (event) => {
  // these headers let your S3-hosted website call this function (CORS)
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "OPTIONS,POST",
  };

  try {
    const body = JSON.parse(event.body);

    if (!body.name || !body.email || !body.message) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "name, email and message are all required" }),
      };
    }

    const item = {
      id: Date.now().toString(),
      name: body.name,
      email: body.email,
      message: body.message,
      submittedAt: new Date().toISOString(),
    };

    await docClient.send(
      new PutCommand({
        TableName: TABLE_NAME,
        Item: item,
      })
    );

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ message: "feedback saved successfully" }),
    };
  } catch (err) {
    console.log("error saving feedback:", err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: "something went wrong saving your feedback" }),
    };
  }
};
