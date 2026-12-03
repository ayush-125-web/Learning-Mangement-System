import { gql } from "@apollo/client";

export const SIGNUP_USER=gql`
  mutation SIGNUPUSER($userDetails:UserDetails){
    sign_up(userDetails:$userDetails){
        user_name
        user_role
    }
  }
`