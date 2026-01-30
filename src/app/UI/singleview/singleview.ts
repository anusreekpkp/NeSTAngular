import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Apiservice } from '../../apiservice';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-singleview',
  imports: [],
  templateUrl: './singleview.html',
  styleUrl: './singleview.css',
})
export class Singleview implements OnInit {
  singleproduct: any;

  constructor(
    private route: ActivatedRoute,
    private apiservice: Apiservice,private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const productid = this.route.snapshot.paramMap.get('titleid');

    if (productid) {
      this.apiservice.getsingleProduct(productid).subscribe((data:any) => {
        this.singleproduct = data;
        this.cdr.detectChanges();
        console.log('Single product:', data);
      });
    }
  }
}
