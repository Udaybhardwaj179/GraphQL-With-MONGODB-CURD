const { GraphQLSchema, GraphQLObjectType, GraphQLString, GraphQLInt,GraphQLList } = require("graphql")
const User= require("../models/User")

const UserType = new GraphQLObjectType({
    name: "User",
    fields: {
        id: {type: GraphQLString,},
        name: {type: GraphQLString},
        age: {type: GraphQLInt }
    }
})

const RootQuery = new GraphQLObjectType({

    name: "RootQueryType",
    fields: {
        users:{
            type: new GraphQLList(UserType),
            async resolve(parent,args){
                return await User.find()
            }
        },
        user:{
            type:UserType,
            args:{id : {type : GraphQLString}},
            resolve(parent,args){
                return User.findById(args.id)
            }

            
        },
    }
});

// mutation Working
const Mutation = new GraphQLObjectType({
    name:"Mutation",
    fields:{
        addUser:{
            type:UserType,
            args:{
                name:{type:GraphQLString},
                age :{type: GraphQLInt },
            },
            async resolve(parent,args){
                const  user=await new User({
                    name:args.name,
                    age:args.age
                })
                return await user.save()
                
            }

        },
        updateUser:{
            type:UserType,
            args:{
                id:{type:GraphQLString},
                name:{type:GraphQLString},
                age :{type: GraphQLInt },
            },
            async resolve(parent,args){
               return await User.findByIdAndUpdate( args.id,{name:args.name , age:args.age},{new:true})
            }

        },
        deleteUser:{
            type:UserType,
            args:{
                id:{type:GraphQLString},
            },
            async resolve(parent,args){
                return await User.findByIdAndDelete( args.id)
                throw new Error("USer not Found ");  
            }

        }
        
    }
})


module.exports = new GraphQLSchema({
    query: RootQuery,
    mutation:Mutation
})