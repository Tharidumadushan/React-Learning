import { Component } from "react";
import Logo from "./Logo";

class Students extends Component{
    constructor(props){
        super(props)
        this.state = {year:0,color:'black',speed:3,visible:true}
    }

    static getDerivedStateFromProps(nextProps,prevState){
        console.log('01. Get Derived State From Props')
        const newYear = new Date().getFullYear() - nextProps.age

        // Need to return changing states
        if(newYear === prevState.year){
            return null;
        }else{
            return({year:newYear})
        }
    }

    removeLogo = (event)=>{
        this.setState({visible:!this.state.visible})
    }

    render(){
        const {name,age} = this.props
        
        return(
        <div style={{backgroundColor:this.state.color}}>
            {this.state.visible && <Logo animationDuration={this.state.speed}/>}
            <h3>Name - {name}</h3>
            <h3>Age - {age}</h3>
            <h3>year - {this.state.year}</h3>
            <input type="button" value="Remove Logo" onClick={this.removeLogo} />
        </div>
       )
    }

    // Call after sucessfully mount of the component
    componentDidMount(){
        console.log('Component Did Mount')
        setTimeout(() => {
            this.setState({color:'red'});
        }, 2000);
    }

    // Shuld this component need to update ?
    shouldComponentUpdate(nextProps,nextState){
        console.log('Shuld Component Update')
        if(nextProps.name.length > 0){
            return true
        }
        return false;
    }

    getSnapshotBeforeUpdate(prevProps,prevState){
        console.log('Get Snapshot Before Update')
        return prevProps.name;
    }

    // runs after component update
    componentDidUpdate(prevProps,prevState,snapshot){
        console.log('Component Did Update ?');
        console.log(snapshot)
        
        if(this.props.name != this.state.speed){
            this.setState({speed:this.props.name})
        }

    }
  
}

export default Students;
