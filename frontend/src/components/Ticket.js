import React, { Component } from 'react'
import axios from 'axios'

class Ticket extends Component {
  constructor() {
    super()
    this.state = {
      ticket_number: '',
      title: '',
      description: '',
      resolution_notes: '',
      status:'',
      img:'',
      file: '',
      imagePreviewUrl: '',
      errors: {}
    }
    
    this.onChange = this.onChange.bind(this)
    this.onSubmit = this.onSubmit.bind(this)
  }
  onChange(e) {
    this.setState({ [e.target.name]: e.target.value })
  }

  _handleSubmit(e) {
    e.preventDefault();
    // TODO: do something with -> this.state.file
    
    console.log('handle uploading-', this.state.file);
    console.log('file burada');
  }

  _handleImageChange(e) {
    e.preventDefault();

    let reader = new FileReader();
    let file = e.target.files[0];

    reader.onloadend = () => {
      this.setState({
        file: file,
        imagePreviewUrl: reader.result
      });
    }

    reader.readAsDataURL(file)
  }

  onSubmit(e) {
    e.preventDefault()

    console.log("ONSUBMİTTE")

    let formData = new FormData()
    formData.append('img', this.state.file)
    formData.append('ticket_number', this.state.ticket_number)
    formData.append('title', this.state.title)
    formData.append('description', this.state.description)
    formData.append('resolution_notes', this.state.resolution_notes)

    axios({
      method: 'post',
      url: '/api/tickets',
      data: formData,
      headers: {'Content-Type': 'multipart/form-data' }
      })
      .then(function (response) {
          //handle success
            console.log(response);
      })
      .catch(function (response) {
          //handle error
            console.log(response);
      })

  }


  

  onChangeHandler=event=>{

    console.log(event.target.files[0])

}

  render() {
    let {imagePreviewUrl} = this.state;
    let $imagePreview = null;
    if (imagePreviewUrl) {
      $imagePreview = (<img src={imagePreviewUrl} />);
    } else {
      $imagePreview = (<div className="previewText">Please select an Image for Preview</div>);
    }




    return (
      
      <div className="container">
          
        <div className="jumbotron mt-5">
          <div className="col-sm-8 mx-auto">
            <h1 className="text-center">ADD TICKET</h1>
          </div>
          <form encType="multipart/form-data" noValidate onSubmit={this.onSubmit} >
            <div>
            <label htmlFor="ticket_number" className="mx-3"><p>Ticket Number</p></label> 
            <input type="text" id="ticket_number" className="mx-2" placeholder="Enter ticket number"
              value={this.state.ticket_number}
              onChange={this.onChange}  name="ticket_number" required ></input>
            </div>
            <br/>
            <div>
            <label htmlFor="title" className="mx-3"><p>Title</p></label> 
            <input type="text" id="title" className="mx-2" placeholder="Enter title"
              value={this.state.title}
              onChange={this.onChange}  name="title" required ></input>
            </div>
          <br></br>
              <div> 
                <label htmlFor="description" className="mx-3"><p>Description</p></label> 
                <textarea id="description" name="description"  className="mx-4" rows="3"
                  placeholder="Enter description"
                  value={this.state.description}
                  onChange={this.onChange}  required> 
                </textarea> 
               </div>  
           <br></br>
           <div> 
             <label htmlFor="resolution_notes" className="mx-3">Resolution Notes</label> 
             <textarea id="resolution_notes"  className="mx-3" name="resolution_notes" rows="2"
                 placeholder="Enter initial notes"
                 value={this.state.resolution_notes}
                 onChange={this.onChange}  > 
             </textarea> 
           </div>  
           <br></br>
           <div className="previewComponent">
          <form onSubmit={(e)=>this._handleSubmit(e)}>
            <input className="fileInput" 
              type="file" 
              onChange={(e)=>this._handleImageChange(e)} />
            <button className="submitButton" 
              type="submit" 
              onClick={(e)=>this._handleSubmit(e)}>Upload Image</button>
          </form>
         
        </div>
        <br></br>
            <div> 
                <button type="submit">Submit</button> 
            </div> 
          </form>
        </div>
      </div>
    )
  }
}

export default Ticket