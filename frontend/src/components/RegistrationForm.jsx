export default function RegistrationForm(){
    
    return(
        <div>
            <form>
                <h1>Register Here!</h1>
                <label>Full Name:</label>
                <input type="text" id="name" placeholder="Enter your name"/>
                <label>Username:</label>
                <input type="text" id="username" placeholder="Enter your Username"/>
                <label>Email:</label>
                <input type="email" id="email" placeholder="Enter your email address"/>
                <label>Password:</label>
                <input type="password" id="password" placeholder="Enter your password"/>
                <label>Confirm Password:</label>
                <input type="password" id="confPassword" placeholder="Confirm password"/>
                <button type="submit" >Register</button>
            </form>
        </div>
    )
}