import {test, expect} from '@playwright/test';
// Hooks for API  - 
test.beforeAll('run before all tests', async () => {
    console.log('This is running before all tests');
});

// Hooks run this after each test
test.afterEach('run after each test', async () => {
    console.log('This is running after each test');
});
//Hooks run after all tests
test.afterAll('run after all tests', async () => {
    console.log('This is running after all tests');
});

// POST  api articles and loging 

test.only('create, get and delete article', async ({ request }) => {
    // first we need to login to get the auth token
 const tokenResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login',{
    data:{"user": {"email": "yilma.mek@gmail.com", "password": "Amhara27$"}}        
})
// declear the response json
    const tokenResponseJSON = await tokenResponse.json();
    //print the response json
    console.log(tokenResponseJSON);
    //extract the auth token from the response json
    const authToken = 'Token ' + tokenResponseJSON.user.token;
    console.log(`Auth Token: ${authToken}`);
    
// now use the auth token to create a new article
   // create a new article  
 const  newArticleResponse = await request.post('https://conduit-api.bondaracademy.com/api/articles',
    {data: {
        "article": {
        "title": "Anoka Winter Tales",
        "description": "Winter ",
        "body":"Streetlmaps glow like warm beacons as the Missippi edges into stillness.","tagList":["Test"]}
    },
    headers: {
        'Authorization': authToken,
        'Content-Type': 'application/json'  
    }
})
const newArticleResponseJSON = await newArticleResponse.json();
console.log(`Actual status code: ${newArticleResponse.status()}`);
console.log('Response body:', newArticleResponseJSON);
expect(newArticleResponse.status()).toEqual(201);
expect(newArticleResponseJSON.article.title).toEqual('Anoka Winter Tales');
//slug id is a dynamic value we need it later to delete the article
const slugId = newArticleResponseJSON.article.slug;
console.log(newArticleResponseJSON);

//get the article to verify it was created
 const articlesResponse = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0', {
       headers: {
        'Authorization': authToken,
        'Content-Type': 'application/json'  
    }
 })
 const articlesResponseJSON = await articlesResponse.json();
 expect(articlesResponse.status()).toEqual(200);
 expect(articlesResponseJSON.articles[0].title).toEqual('Anoka Winter Tales');

//delete the article after verification
 const deleteArticleResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${slugId}`, {
       headers: {
        'Authorization': authToken,
        'Content-Type': 'application/json'  
    }
 })
 //verify the article was deleted with expected status code 204
 expect(deleteArticleResponse.status()).toEqual(204);
 console.log(`Article with slug ${slugId} deleted successfully.`);
});

//update article 
test('create, update and delete article', async ({ request }) => {
    // first we need to login to get the auth token
 const tokenResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login',{
    data:{"user": {"email": "yilma.mek@gmail.com", "password": "Amhara27$"}}        
})
// declear the response json
    const tokenResponseJSON = await tokenResponse.json();
    //print the response json
    console.log(tokenResponseJSON);
    //extract the auth token from the response json
    const authToken = 'Token ' + tokenResponseJSON.user.token;
    console.log(`Auth Token: ${authToken}`);
    
// now use the auth token to create a new article
   // create a new article  
 const  newArticleResponse = await request.post('https://conduit-api.bondaracademy.com/api/articles',
    {data: {
        "article": {
        "title": "Anoka Winter New Tales",
        "description": "Winter ",
        "body":"Streetlmaps glow like warm beacons as the Missippi edges into stillness.","tagList":["Test"]}
    },
    headers: {
        'Authorization': authToken,
        'Content-Type': 'application/json'  
    }
})
const newArticleResponseJSON = await newArticleResponse.json();
expect(await newArticleResponse.status()).toEqual(201);
expect(newArticleResponseJSON.article.title).toEqual('Anoka Winter New Tales');
//slug id is a dynamic value we need it later to delete the article
const slugId = newArticleResponseJSON.article.slug;
console.log(newArticleResponseJSON);

//update the article title
const updatedTitleResponse = await request.put(`https://conduit-api.bondaracademy.com/api/articles/${slugId}`, 
    {data: {
        "article": {
        "title": "Anoka Winter Tales-modified",
        "description": "Winter ",
        "body":"winter is enjoyable in Anoka.","tagList":["Test"]}
    },
      headers: {
        'Authorization': authToken,
        'Content-Type': 'application/json'  
    }
})

const updatedArticleResponse = await updatedTitleResponse.json();
expect (updatedTitleResponse.status()).toEqual(200);
expect (updatedArticleResponse.article.title).toEqual('Anoka Winter Tales-modified');
//extract the updated article slug
const newSlugId = updatedArticleResponse.article.slug;
//console.log(`Updated Article Slug: ${updatedSlugId}`);

//
//get the article to verify it was created
 const articlesResponse = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0', {
       headers: {
        'Authorization': authToken,
        'Content-Type': 'application/json'  
    }
 })
 const articlesResponseJSON = await articlesResponse.json();
 //expect(articlesResponse.status()).toEqual(200);
 expect(articlesResponseJSON.articles[0].title).toEqual('Anoka Winter Tales-modified');

//delete the article after verification
 const deleteArticleResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${newSlugId}`, {
       headers: {
        'Authorization': authToken,
        'Content-Type': 'application/json'  
    }
 })
 //verify the article was deleted with expected status code 204
 expect(deleteArticleResponse.status()).toEqual(204);
   
});

