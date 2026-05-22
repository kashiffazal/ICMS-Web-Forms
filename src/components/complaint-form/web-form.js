import React, { Component } from 'react';
import { Form, Input, DatePicker, Select, Row, Col, Button, message, Spin } from 'antd';
import Services from '../services';
import { connect } from 'react-redux';
import mapStateToProps from '../../store/mapStateToProps';
import mapDispatchToState from '../../store/action';
import Firestore from '../firestore';

const FormItem = Form.Item;
const Option = Select.Option;
const { TextArea } = Input;

class ComplaintWebForm extends Component {

    state = {
        loader: false,
        list_data: null,
        user_data: null,
        thankyou_status: false,
        complaint_number: null
    }//End state

    submitForm = (e) => {
        e.preventDefault();
        this.props.form.validateFields((err, values) => {
            if (err) { return false; }
            this.setState({ loader: true });
            values.requiredData = { ...this.props.store_values.brand, ...this.props.store_values.client };
            Services.http('post', 'customer-form/post/index.php', values).then(res => {
                this.setState({ loader: false });
                if (res) {
                    message.success("Service request has been submitted successfully");
                    this.props.form.resetFields();
                    this.setState({ thankyou_status: true, complaint_number: res.c_number });

                    //Add notification data on firestore
                    let notificationData = values;
                    notificationData.c_number = res.c_number;
                    notificationData.insert_datae_time = res.insert_datae_time;
                    notificationData.item = res.item;
                    notificationData.id = res.id;
                    this.addNotification(notificationData);
                    //console.log(res);

                }//End if condition
            });

        });//End form properties
    }//End function

    getListData = () => {
        this.setState({ loader: true });
        Services.http('get', 'customer-form/get/index.php').then(res => {
            this.setState({ loader: false });
            if (res) {
                this.setState({ list_data: res.data, user_data: res.userData });
            }//End if condition
        });
    }//End function


    addNotification = (data) => {
        const db = Firestore.firestore();
        db.collection("technorama").doc((data.id).toString()).set({
            id: data.id,
            name: data.name,
            c_number: data.c_number,
            date: data.insert_datae_time,
            item: data.item
        }).then().catch(error => { console.error("Error pushing notification: ", error); });
    }//End function


    render() {
        const { getFieldDecorator } = this.props.form;
        const st = this.state;
        const dfv = this.props.store_values.client;
        return (

                    <div className="web-form">
                        <Spin spinning={this.state.loader} size="large" tip="Please wait...">
                            <Form className="form-container form-style-1" onSubmit={this.submitForm}>
                                {!this.state.thankyou_status ?
                                    <span>
                                        <Row gutter={20}>
                                            <Col lg={8} md={8} sm={24} xs={24}>
                                                <FormItem label="Customer Name" hasFeedback>{getFieldDecorator('name', { rules: [{ required: true, message: 'Please input your name' }], })(<Input placeholder="Please type your name" />)}</FormItem>
                                            </Col>
                                            <Col lg={8} md={8} sm={24} xs={24}>
                                                <FormItem label="Contact No" hasFeedback>{getFieldDecorator('contact_number', { rules: [{ required: true, message: 'Please input contact number' }], })(<Input placeholder="Please type contact number" />)}</FormItem>
                                            </Col>
                                            <Col lg={8} md={8} sm={24} xs={24}>
                                                <FormItem label="Email" hasFeedback>{getFieldDecorator('email', { rules: [{ type: 'email', message: 'The input is not valid E-mail!' }, { required: false, message: 'Please input email' }], })(<Input placeholder="Please type your email" />)}</FormItem>
                                            </Col>
                                        </Row>

                                        <Row gutter={20}>
                                            <Col lg={24} md={24} sm={24} xs={24}>
                                                <FormItem label="Address" hasFeedback>{getFieldDecorator('address', { rules: [{ required: true, message: 'Please input your current address' }], })(<Input placeholder="Please type current address" />)}</FormItem>
                                            </Col>
                                        </Row>

                                        <Row gutter={20}>
                                            <Col lg={8} md={8} sm={24} xs={24}>
                                                <FormItem label="City" hasFeedback>{getFieldDecorator('city_ref_id', { initialValue: "", rules: [{ required: true, message: 'Please select your city' }] })(
                                                    <Select
                                                        showSearch
                                                        optionFilterProp="children"
                                                        filterOption={(input, option) => option.props.children.toLowerCase().indexOf(input.toLowerCase()) >= 0}
                                                    >
                                                        <Option value="">-Select-</Option>
                                                        {this.state.list_data &&
                                                            this.state.list_data.city_list.map((item, i) => {
                                                                return (<Option key={i} value={item.id}>{item.name}</Option>)
                                                            })
                                                        }
                                                    </Select>
                                                )}</FormItem>
                                            </Col>
                                            <Col lg={8} md={8} sm={24} xs={24}>
                                                <FormItem label="Date of Purchase" hasFeedback>{getFieldDecorator('purchase_date', { rules: [{ required: false, message: 'Please select date' }], })(<DatePicker format={'DD-MM-YYYY'} />)}</FormItem>
                                            </Col>
                                            <Col lg={8} md={8} sm={24} xs={24}>
                                                <FormItem label="Item" hasFeedback>{getFieldDecorator('item_ref_id', { initialValue: "", rules: [{ required: true, message: 'Please select your item' }] })(
                                                    <Select
                                                        showSearch
                                                        optionFilterProp="children"
                                                        filterOption={(input, option) => option.props.children.toLowerCase().indexOf(input.toLowerCase()) >= 0}
                                                    >
                                                        <Option value="">-Select-</Option>
                                                        {this.state.list_data &&
                                                            this.state.list_data.item_list.map((item, i) => {
                                                                return (<Option key={i} value={item.id}>{item.name}</Option>)
                                                            })
                                                        }
                                                        <Option value="other">Other</Option>
                                                    </Select>
                                                )}</FormItem>
                                            </Col>
                                        </Row>

                                        <Row gutter={20}>
                                            <Col lg={24} md={24} sm={24} xs={24}>
                                                <FormItem label="Write Your Message" hasFeedback>{getFieldDecorator('description', { rules: [{ required: false, message: 'Please type some decription' }], })(<TextArea rows={4} placeholder="Please type some description" />)}</FormItem>
                                            </Col>
                                        </Row>

                                        <hr className="hr" /><br />

                                        <div className="text-center">
                                            <Button className="submit_btn" type="primary" size="large" htmlType="submit" loading={this.state.loader}>Submit Service Request</Button>
                                        </div>
                                    </span>
                                    :
                                    <div className="thankyou-container">
                                        <i className="fa fa-check-circle" />
                                        <h2>Thank You!</h2>
                                        <p>
                                            Your request has been received.<br />
                                            Your tracking number is <b>{st.complaint_number}</b>.<br />You can track your request by tracking number or by your contact number also.
                                        </p>
                                    </div>
                                }
                            </Form>
                        </Spin>
                    </div>
        )//End return
    }//End render
    componentDidMount() {
        this.getListData();

        const db = Firestore.firestore();
        // //Getting client details
        db.collection('technorama').doc('client-details').onSnapshot(res => {
            var data = res.data();
            if (data) {
                this.props.changeStateToReducer('client', res.data());//Update local storage data
            }
        }, (error) => { console.log('Error!', error); this.setState({ loader_brand: false }); })

        // //Getting brand details
        db.collection('brand').doc('yushin-cms').onSnapshot(res => {
            var data = res.data();
            if (data) {
                this.props.changeStateToReducer('brand', res.data());//Update local storage data
                //console.log(this.props.store_values.brand);
            }
        }, (error) => { console.log('Error!', error); this.setState({ loader_client: false }); })

    }//End componentDidMount
}//End class

export default connect(mapStateToProps, mapDispatchToState)(Form.create()(ComplaintWebForm));