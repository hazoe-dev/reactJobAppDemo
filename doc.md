**Step 1**: Install JSON Server (Fake Backend)  
`npm install -g json-server`  
**Step 2**: Run the JSON Server    
`json-server --watch db.json --port 8000`   
➢ This starts our fake backend using the data in db.json. Our dummy job posts are now
available at:  
http://localhost:8000/posts  
**Step 3**: Run the React App  
`npm install`    # Installs all required packages  
`npm start `     # Starts the React application  

#### Understanding the React Code Structure

1. **The HTML Entry Point** (_index.html_)  
2. **The JavaScript Entry Point** (_index.js_)  
   The src/index.js file connects React to our HTML
3. **The Main App Component** (_App.js_)  
    App.js contains our main application component  
4. **The Search Component** (_AllPosts.jsx_)

Replace the JSON Server with our Spring Boot backend, but the React code
will work the same way - it just needs to get an array of job posts in the same format.