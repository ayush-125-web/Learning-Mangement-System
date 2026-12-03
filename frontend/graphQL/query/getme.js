import { gql } from "@apollo/client";

export const GET_ME=gql`
query GETME{
    me{
        user_name
        user_role
    }
}
`