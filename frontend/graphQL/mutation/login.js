import { gql } from "@apollo/client";

export const LOGIN_USER=gql`
  mutation LOGINUSER($email:String!,$password:String!){
    login(email:$email,password:$password){
      user_name
      user_role 
    }
  }
`