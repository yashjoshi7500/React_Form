import { useForm } from "react-hook-form"


function Form()
{

    const { register , handleSubmit,formState:{errors,isSubmitting,isSubmitted} } = useForm();



    async function submitForm(data)
    {
        await new Promise((resolve)=>setTimeout(resolve,5000));
        console.log(data);
    }

    // function submitForm(data)
    // {
    //     console.log(data.name.trim());
    // }

    console.log("render");
    return(
        <>
        <form onSubmit={handleSubmit(submitForm)}>
        <div>
            <label htmlFor="first">Name:</label>
            <input  className={
    errors.name
      ? " errorInput"
      : isSubmitted
      ? " successInput"
      : "input"
  }
            id="first" {...register('name',
                {
                    required:"Name can't be empty",
                    minLength:{
                        value:3,
                        message:"Minimum lenght should be 3"
                    }
                    
                }
            )}></input>
            {errors.name&&<span className="error">{errors.name.message}</span>}
           
        </div>
          <br/>

           <div>
            <label htmlFor="second">Email:</label>
            <input id="second" {...register('email',
            {required: "Email is required",
          pattern:{
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: "Invalid Email Address"
          }}
        )}></input>
         {errors.email && <span className="error">{errors.email.message}</span>}

        </div>
        
           <br/>
           <div>
            <label htmlFor="third">Password:</label>
            <input id="third" {...register('password',
                {
    required: "Password is required",
    minLength: {
      value: 6,
      message: "Password must be at least 6 characters"
    }
  }
            )}></input>
            {errors.password && <span className="error">{errors.password.message}</span>}
        </div>
           <br/>
        {/* <input className="button" type="submit" disabled={isSubmitting}
         value={isSubmitting?"Submitting":"Submit"}></input> */}

         <button type="submit" disabled={isSubmitting}>{isSubmitting?"Submitting":"Submit"}</button>
        </form>
        </>
    )

}

export default Form;