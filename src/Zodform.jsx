
import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import {z}  from 'zod';

const formSchema=z.object({
    name:z.string().min(3,"Minimum length should be three").max(20,"Maximum lenght should be 20"),
    age:z.coerce.number().min(10,"Minimum age should be 10").max(25),
    password:z.string().min(5,"Minimum length should be 3"),
    confirm:z.string(),
    email:z.email("Email is invalid"),

}).refine((data)=>data.password===data.confirm,{
    message:"Password donot match",
    path:["confirm"],
});

function ZodForm()
{

    const { register , handleSubmit,formState:{errors} } = useForm({
        resolver:zodResolver(formSchema)
    });

    function submitForm(data)
    {
        console.log(data);
    }

    console.log("render");
    return(
        <>
        <form onSubmit={handleSubmit(submitForm)}>
        <div>
            <label htmlFor="first">Name:</label>
            <input id="first" {...register('name',)}></input>
            {errors.name&&<span>{errors.name.message}</span>}
           
        </div>

           <div>
            <label htmlFor="second">Age:</label>
            <input id="second" {...register('age')}></input>
              {errors.age&&<span>{errors.age.message}</span>}
        </div>

           <div>
            <label htmlFor="third">Password:</label>
            <input type="password" id="third" {...register('password')}></input>
              {errors.password&&<span>{errors.password.message}</span>}
        </div>

         <div>
            <label htmlFor="fourth">Email:</label>
            <input type="email" id="fourth" {...register('email')}></input>
              {errors.password&&<span>{errors.email.message}</span>}
        </div>

         <div>
            <label htmlFor="fifth">Confirm Password:</label>
            <input type="password" id="fifth" {...register('confirm')}></input>
              {errors.confirm&&<span>{errors.confirm.message}</span>}
        </div>



        <button >Submit</button>
        </form>
        </>
    )

}

export default ZodForm;