export const loginValidator = (values)=>{
    const errors={};
    if(!values.email || !values.email.trim()){
        errors.email = 'Email is required';
    }
    if(!values.password || !values.password.trim()){
        errors.password = 'Password is required';
    }
    return errors;
}