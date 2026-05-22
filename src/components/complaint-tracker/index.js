import React, { Component } from 'react';
import { Form, Input, Row, Col, Button, Spin } from 'antd';
import Services from '../services';
import { connect } from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';

const FormItem = Form.Item;

class ComplaintTracker extends Component {
	
	state = {
		loader: false,
    data: null,
    user_data : null,
	}

	getUserData = () => {
		this.setState({ loader: true });
		Services.http('get', 'complaint-tracker/get.php').then(res => {
			this.setState({ loader: false });
			if (res) {
				this.setState({ user_data : res.data[0] });
				//console.log(res.data[0]);
			}//End if condition
		});
	}//End function


	submitForm = (e) => {
		e.preventDefault();
		this.props.form.validateFields((err, values) => {
			if (err) { return false; }
			this.setState({ loader: true });
			Services.http('get', 'complaint-tracker/index.php?complaint_or_contact_no='+values.tracking_number).then(res => {
				this.setState({ loader: false });
				if (res) {
          //console.log(res);
          this.setState({data : res.data});
				}else{
          this.setState({data : null});
        }//End if condition
			});

		});//End form properties
	}//End function


  currentData = () => {
    return this.state.data.current.map((item,i) => {
      return(
        <div key={i} className="track-container">

          {(item.type === 'contact_number' ? <div className="title"><h3 className="m-0">Tracking Number : {item.complaint_number}</h3><p className="m-0">Item : {item.item}</p></div> : '')}
          {(item.type === 'track_number' ? <div className="title"><h3 className="m-0">Item : {item.item}</h3></div> : '')}
          {item.closed_date && 
            <Row gutter={10} className="track-row-container">
              <Col lg={18} md={18} sm={14} xs={24}>
                <p className="row-title">{item.closed_date}, {item.closed_time}</p>
                <p className="row-data">Request has been closed</p>
              </Col>
              <Col lg={6} md={6} sm={10} xs={24}>
                <p className="row-title">Status</p>
                <p className="row-data">Closed</p>
              </Col>
            </Row>
          }

          {item.completed_date && 
            <Row gutter={10} className="track-row-container">
              <Col lg={18} md={18} sm={14} xs={24}>
                <p className="row-title">{item.completed_date}, {item.completed_time}</p>
                <p className="row-data">Task has been completed successfully.</p>
              </Col>
              <Col lg={6} md={6} sm={10} xs={24}>
                <p className="row-title">Status</p>
                <p className="row-data">Completed</p>
              </Col>
            </Row>
          }

          {item.assign_date && 
            <Row gutter={10} className="track-row-container">
              <Col lg={18} md={18} sm={14} xs={24}>
                <p className="row-title">{item.assign_date}, {item.assign_time}</p>
                <p className="row-data">Technician has been assign.</p>
              </Col>
              <Col lg={6} md={6} sm={10} xs={24}>
                <p className="row-title">Status</p>
                <p className="row-data">Work in progress</p>
              </Col>
            </Row>
          }

          <Row gutter={10} className="track-row-container">
            <Col lg={18} md={18} sm={14} xs={24}>
              <p className="row-title">{item.insert_date}, {item.insert_time}</p>
              <p className="row-data">Request has been registered by {item.name}.</p>
            </Col>
            <Col lg={6} md={6} sm={10} xs={24}>
              <p className="row-title">Status</p>
              <p className="row-data">Received</p>
            </Col>
          </Row>
        </div>
      )
    });
  }//End function

  closedData = () => {
    return this.state.data.closed.map((item,i) => {
      return(
        <div key={i} className="track-container">

          {(item.type === 'contact_number' ? <div className="title"><h3 className="m-0">Tracking Number : {item.complaint_number}</h3><p className="m-0">Item : {item.item}</p></div> : '')}
          {(item.type === 'track_number' ? <div className="title"><h3 className="m-0">Item : {item.item}</h3></div> : '')}


          <Row gutter={10} className="track-row-container">
            <Col lg={18} md={18} sm={14} xs={24}>
              <p className="row-title">{item.closed_date}, {item.closed_time}</p>
              <p className="row-data">Complaing has been closed</p>
            </Col>
            <Col lg={6} md={6} sm={10} xs={24}>
              <p className="row-title">Status</p>
              <p className="row-data">Closed</p>
            </Col>
          </Row>
        </div>
      )//End return
    })//End map
  }//End function


	render() {
    const { getFieldDecorator } = this.props.form;
    const dfv = this.props.store_values.client;
    const st = this.state;
		return (
			<div className="container-img">
        <div className="container-color">
          <Row gutter={20}>
            <Col lg={5} md={4} sm={24} xs={24}></Col>
            <Col lg={14} md={16} sm={24} xs={24}>

              <div className="container-sm">
                <div className="form-header">
                  <img src={`${process.env.PUBLIC_URL}/image/logo-w.png`} alt=""/>
                  <h1 className="m-0">Online Request Tracking Form</h1>
                  <p className="m-0">Click <a href="/#/request">here</a> to go to service request form.</p>
                </div>
                <Spin spinning={this.state.loader} size="large" tip="Please wait...">
                <Form className="form-container form-style-1" onSubmit={this.submitForm}>

                  <label className="dis-block m-b-5" style={{color:'#000'}}>You can track by request tracking number or by your contact number"</label>
                  <Row gutter={5}>
                    <Col lg={18} md={18} sm={14} xs={24}>
                    <FormItem style={{marginBottom:'0px'}} hasFeedback>{getFieldDecorator('tracking_number', {rules: [{required: true, message: 'Please input tracking / contact number'}],})(<Input placeholder="Tracking number / Contact Number"/>)}</FormItem>
                    </Col>
                    <Col lg={6} md={6} sm={10} xs={24}>
                      <Button className="m-b-4 submit_btn_track w-full" type="primary" size="large" htmlType="submit" loading={this.state.loader}>Track</Button>
                    </Col>
                  </Row>
                  <hr className="hr"/><br/>
                  {this.state.data && this.currentData()}

                  {this.state.data && 
                    <span>
                      {this.state.data.closed.length > 0 && <h3><b>History:</b></h3>}
                      {this.closedData()}
                    </span>
                  }

                  <br/><hr/><br/>
                  <div className="text-center">
                    {st.user_data &&
                      <span>
                        {st.user_data.address}<br/>
                        {st.user_data.first_name+' '+st.user_data.last_name} : {st.user_data.contact_number}<br/>
                        <a href={dfv.clientCompanyWebLink} target="_blank" rel="noopener noreferrer">{dfv.clientCompanyWebDomain}</a>
                      </span>
                    }
                  </div>

                </Form>
              </Spin>
              </div>

            </Col>
            <Col lg={5} md={4} sm={24} xs={24}></Col>
          </Row>


        </div>
      </div>
		)//End return
  }//End render
  componentDidMount(){this.getUserData();}
}//End class

export default connect(mapStateToProps)(Form.create()(ComplaintTracker));