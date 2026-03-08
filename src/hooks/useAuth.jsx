import React, { use } from 'react'
import { AuthContext } from '../Auth/AuthContext'

const useAuth = () =>  use(AuthContext);



export default useAuth
